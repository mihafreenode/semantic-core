/**
 * The repairs of docs/normative-sources-stage-2-blind-review-2026-09-25.md,
 * B1 to B4, with the review's counterexamples as acceptance tests, built here
 * over the fixture world rather than over the review's scratch worlds. Each
 * describe names the finding it closes; the mutations are B1 to B4 in
 * mutations/normative.json.
 */

import { describe, expect, it } from "vitest";

import type { EvaluationRequest, NormativeInput, RelationInput } from "../../src/normative/index.js";
import { evaluate } from "../../src/normative/index.js";
import { DORA_CONDITIONS, EXPECTATIONS, MOMENT, accept, key, reading } from "./world.js";

const E = EXPECTATIONS;
const ALL: NormativeInput["expectations"] = Object.values(E);

function run(requests: readonly EvaluationRequest[], relations: readonly RelationInput[] = [], world = reading()) {
  return evaluate(world, { expectations: ALL, relations, requests });
}

function one(request: EvaluationRequest, relations: readonly RelationInput[] = [], world = reading()) {
  const [evaluation] = run([request], relations, world);
  if (evaluation === undefined) throw new Error("no evaluation");
  return evaluation;
}

const HALF_YEAR = { period: { start: "2026-01-01T00:00:00Z", end: "2026-07-01T00:00:00Z" }, rule: "stated-by-source", computedBy: "reviewer/Person/reviewer" };
const january = { start: "2026-01-01T00:00:00Z", end: "2026-02-01T00:00:00Z" };
const halfYear = HALF_YEAR.period;

const maintained = (observations: NonNullable<EvaluationRequest["time"]>["observations"], mode: "WITHIN" | "THROUGHOUT" = "THROUGHOUT"): EvaluationRequest => ({
  id: "EV-REGISTER",
  expectation: key(E.dora283),
  subject: "w.Register",
  at: MOMENT,
  conditions: DORA_CONDITIONS,
  requirement: "T-REGISTER-MAINTAINED",
  time: { mode, window: HALF_YEAR, observations },
});

/** The CRO's memo, a document, also says the register is maintained; the compliance officer says so in an interview. */
const documented = () => reading({ bearings: [{ evidence: "E-CRO-STATEMENT", proposition: "T-REGISTER-MAINTAINED", stance: "SUPPORTS" }, { evidence: "E-CO", proposition: "T-REGISTER-MAINTAINED", stance: "SUPPORTS" }] });

describe("B1: covered time carries the standing its evidence licenses, and a document never covers as demonstrated (F10)", () => {
  it("reads a window a register extract demonstrates over January and a memo asserts over the half year as covered at ASSERTED", () => {
    const evaluation = one(maintained([{ proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: january }, { proposition: "T-REGISTER-MAINTAINED", evidence: "E-CRO-STATEMENT", covers: halfYear }]), [], documented());
    expect(evaluation.time?.reading).toBe("COVERED");
    expect(evaluation.time?.standing).toBe("ASSERTED");
    expect(evaluation.time?.leaves[0]?.standing).toBe("ASSERTED");
    expect(evaluation.explanation.summary).toContain("window COVERED at ASSERTED");
    expect(evaluation.qualifications.some((q) => q.startsWith("The window's coverage rests on evidence that asserts") && q.includes("demonstrated [2026-01-01T00:00:00.000Z, 2026-02-01T00:00:00.000Z)"))).toBe(true);
  });

  it("reads the same window on the extracts alone as covered at DEMONSTRATED where they cover, and says nothing of licences", () => {
    const evaluation = one(maintained([{ proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: january }]), [], documented());
    expect(evaluation.time?.reading).toBe("PARTLY_COVERED");
    expect(evaluation.time?.standing).toBe("DEMONSTRATED");
    expect(evaluation.qualifications.some((q) => q.startsWith("The window's coverage rests on"))).toBe(false);
  });

  it("reads a window only a person's word covers as covered at CLAIMED, within and throughout", () => {
    const observations = [{ proposition: "T-REGISTER-MAINTAINED", evidence: "E-CO", covers: halfYear }];
    expect(one(maintained(observations), [], documented()).time?.standing).toBe("CLAIMED");
    const within = one(maintained(observations, "WITHIN"), [], documented());
    expect(within.time).toMatchObject({ reading: "COVERED", standing: "CLAIMED" });
    expect(within.qualifications.some((q) => q.includes("observed within the window by its term, at CLAIMED"))).toBe(true);
  });

  it("reads a population member's coverage at the standing of what covers it", () => {
    const evaluation = one(
      {
        id: "EV-REGISTERS",
        expectation: key(E.dora283),
        subject: "w.Halden",
        at: MOMENT,
        conditions: DORA_CONDITIONS,
        population: { members: [{ member: "w.Register", requirement: "T-REGISTER-MAINTAINED" }], enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" },
        time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T-REGISTER-MAINTAINED", evidence: "E-CRO-STATEMENT", covers: halfYear }] },
      },
      [],
      documented(),
    );
    expect(evaluation.time?.members?.[0]).toMatchObject({ member: "w.Register", reading: "COVERED", standing: "ASSERTED" });
    expect(evaluation.time?.standing).toBe("ASSERTED");
  });
});

describe("B3: a member's leaf is about that member and stands for no other (stage 1 P13, through the about check)", () => {
  const audit = (members: NonNullable<EvaluationRequest["population"]>["members"]): EvaluationRequest => ({
    id: "EV-AUDIT-ALL",
    expectation: key(E.dora303e),
    subject: "w.Halden",
    at: MOMENT,
    conditions: DORA_CONDITIONS,
    population: { members, enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" },
  });

  it("refuses one relationship between two members as the leaf of both: either end may read it, not both", () => {
    expect(() => run([audit([{ member: "w.G2031", requirement: "T-G2031-GOVERNS-APP" }, { member: "w.CustomerApp", requirement: "T-G2031-GOVERNS-APP" }])])).toThrow(/member "w.CustomerApp" reads "T-G2031-GOVERNS-APP", which member "w.G2031" already reads/);
  });

  it("lets one member read it, and returns the term each member was read by", () => {
    const evaluation = one(audit([{ member: "w.G2031", requirement: { joint: ["T04", "T-G2031-GOVERNS-APP"] } }, { member: "w.CustomerApp" }]));
    expect(evaluation.population?.members[0]).toMatchObject({ member: "w.G2031", term: { kind: "JOINT", parts: [{ kind: "LEAF", proposition: "T04" }, { kind: "LEAF", proposition: "T-G2031-GOVERNS-APP" }] } });
    expect(evaluation.population?.members[1]).toEqual({ member: "w.CustomerApp", standing: "UNSUPPORTED" });
  });
});

describe("B2: a conflict is between two expectations at one moment; an evaluation as at another moment is named and not read", () => {
  const reporting = (id: string, expectation: string, at = MOMENT): EvaluationRequest => ({ id, expectation, subject: "w.Halden", at, conditions: [{ proposition: "T01" }], requirement: "T01" });
  const dora = reporting("EV-DORA-19", key(E.dora19));

  it("does not set an evaluation as at 2026 in conflict with one as at 2020, and names it", () => {
    const [now, then] = run([dora, reporting("EV-NIS-23", key(E.nis23), "2020-06-01T00:00:00Z")]);
    expect(now?.applicability.reading).toBe("APPLIES");
    expect(then?.applicability.reading).toBe("APPLIES");
    expect(now?.priority).toMatchObject({ conflicts: [], readAgainst: [], atOtherMoments: ["EV-NIS-23"] });
    expect(then?.priority).toMatchObject({ conflicts: [], atOtherMoments: ["EV-DORA-19"] });
    expect(now?.qualifications.some((q) => q.includes("as at another moment, and not read: EV-NIS-23 (as at 2020-06-01T00:00:00.000Z)"))).toBe(true);
    expect(now?.restsOn).not.toContain(key(E.nis23));
  });

  it("still sets the two in conflict as at one moment, and digests the other-moment case apart from the case alone", () => {
    const [same] = run([dora, reporting("EV-NIS-23", key(E.nis23))]);
    expect(same?.priority.conflicts).toEqual(["EV-NIS-23"]);
    const [other] = run([dora, reporting("EV-NIS-23", key(E.nis23), "2020-06-01T00:00:00Z")]);
    const [alone] = run([dora]);
    expect(other?.inputsDigest).not.toBe(alone?.inputsDigest);
    expect(alone?.qualifications.some((q) => q.includes(`as at ${MOMENT.replace("Z", ".000Z")} in this call: none.`))).toBe(true);
  });
});

describe("B4: a PREVAILS is accepted on its source's standing or on a declared settler's acceptance, and anybody else's acceptance orders nothing (Q58)", () => {
  const reporting = (id: string, expectation: string): EvaluationRequest => ({ id, expectation, subject: "w.Halden", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T01" });
  const pair = [reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23))];
  const identified = (settlers?: readonly string[]): RelationInput => ({
    id: "PREV",
    kind: "PREVAILS",
    prevails: key(E.dora19),
    over: key(E.nis23),
    proposition: "T-IDENTIFIED",
    source: { ref: "dora-2022-2554", edition: "OJ L 333 2022-12-27" },
    ...(settlers === undefined ? {} : { settlers }),
  });

  it("does not let the subject's own officer's acceptance of an unsupported source displace a regime when the relation declares no settler", () => {
    const [dora, nis] = run(pair, [identified()], reading({ acceptances: [accept("T-IDENTIFIED", "halden/Person/compliance-officer")] }));
    expect(nis?.priority.displacedBy).toEqual([]);
    expect(dora?.priority.unsettled).toEqual(["PREV"]);
    expect(dora?.qualifications.some((q) => q.includes("accepted by halden/Person/compliance-officer (the relation declares no settler; an acceptance orders only from a declared settler)"))).toBe(true);
  });

  it("does not let it when the relation declares another settler, and says whom", () => {
    const [dora] = run(pair, [identified(["authority/Person/*"])], reading({ acceptances: [accept("T-IDENTIFIED", "halden/Person/compliance-officer")] }));
    expect(dora?.priority.unsettled).toEqual(["PREV"]);
    expect(dora?.qualifications.some((q) => q.includes("not among its declared settlers authority/Person/*"))).toBe(true);
  });

  it("lets the declared settler's acceptance order, and digests the settlers", () => {
    const [dora, nis] = run(pair, [identified(["authority/Person/*"])], reading({ acceptances: [accept("T-IDENTIFIED", "authority/Person/nca")] }));
    expect(nis?.priority.displacedBy).toEqual(["EV-DORA-19"]);
    expect(dora?.priority.prevailsOver).toEqual(["EV-NIS-23"]);
    const [without] = run(pair, [identified()], reading({ acceptances: [accept("T-IDENTIFIED", "authority/Person/nca")] }));
    expect(without?.inputsDigest).not.toBe(dora?.inputsDigest);
  });

  it("still orders on an asserted source with no acceptance at all, and refuses a malformed settler", () => {
    const [dora] = run(pair, [{ ...identified(), proposition: "D-SECTOR-ACT" }]);
    expect(dora?.priority.prevailsOver).toEqual(["EV-NIS-23"]);
    expect(() => run(pair, [identified(["counsel/*/*"])])).toThrow(/Relation "PREV" names settler "counsel\/\*\/\*"/);
  });

  it("reads one acceptance with one authority: what settles nothing on a condition orders nothing as a relation source", () => {
    const [dora, nis] = run(
      [pair[0]!, { ...pair[1]!, conditions: [{ proposition: "T01" }, { proposition: "T-IDENTIFIED", sense: "UNLESS", settlers: ["authority/Person/*"] }] }],
      [identified(["authority/Person/*"])],
      reading({ acceptances: [accept("T-IDENTIFIED", "halden/Person/compliance-officer")] }),
    );
    expect(nis?.applicability.reading).toBe("APPLIES_UNSETTLED");
    expect(nis?.priority.displacedBy).toEqual([]);
    expect(dora?.priority.conflicts).toEqual(["EV-NIS-23"]);
    expect(dora?.priority.unsettled).toEqual(["PREV"]);
  });
});

const reportingAt = (id: string, expectation: string): EvaluationRequest => ({ id, expectation, subject: "w.Halden", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T01" });
const incidentPair = [reportingAt("EV-DORA-19", key(E.dora19)), reportingAt("EV-NIS-23", key(E.nis23))];
const orders = (id: string, prevails: string, over: string, proposition = "D-SECTOR-ACT"): RelationInput => ({ id, kind: "PREVAILS", prevails, over, proposition, source: { ref: "dora-2022-2554", edition: "OJ L 333 2022-12-27" } });

describe("B5: a leaf the record contradicts covers no time", () => {
  it("reads a contradicted leaf's observations as covering nothing, marks the leaf, and says why", () => {
    const world = reading({ bearings: [{ evidence: "E-SEARCH-DPA", proposition: "T-REGISTER-MAINTAINED", stance: "CONTRADICTS" }] });
    const evaluation = one(maintained([{ proposition: "T-REGISTER-MAINTAINED", evidence: "E-RI-REG-JAN", covers: halfYear }]), [], world);
    expect(evaluation.requirement?.standing).toBe("CONTRADICTED");
    expect(evaluation.time).toMatchObject({ reading: "NOT_COVERED", covered: [] });
    expect(evaluation.time?.leaves[0]?.standing).toBe("CONTRADICTED");
    expect(evaluation.qualifications).toContain("T-REGISTER-MAINTAINED is contradicted; its 1 observation(s) cover nothing: a state the record contradicts is not read as held for any time.");
  });
});

describe("B6: two applicable expectations stay a conflict while every ordering between them is withheld", () => {
  it("lists the conflict beside the unsettled relation and names the relation in the conflict sentence", () => {
    const [dora, nis] = run(incidentPair, [orders("PREV", key(E.dora19), key(E.nis23), "T-IDENTIFIED")]);
    expect(dora?.priority).toMatchObject({ conflicts: ["EV-NIS-23"], unsettled: ["PREV"] });
    expect(dora?.priority.displacedBy).toEqual([]);
    expect(nis?.priority).toMatchObject({ conflicts: ["EV-DORA-19"], unsettled: ["PREV"] });
    expect(dora?.explanation.summary).toContain("in conflict with EV-NIS-23");
    expect(dora?.qualifications.some((q) => q.includes("the PREVAILS relations between them in this record (PREV) are none of them accepted and met, so none orders"))).toBe(true);
  });
});

describe("B7: orderings are read between pairs and never composed", () => {
  const third = { ...E.dora303e, matter: "incident-reporting" };
  const requests = [...incidentPair, reportingAt("EV-THIRD", key(third))];
  it("says so on every evaluation of a three-way cycle, and on the middle of a chain", () => {
    const cycle = evaluate(reading(), { expectations: [E.dora19, E.nis23, third], relations: [orders("R1", key(E.dora19), key(E.nis23)), orders("R2", key(E.nis23), key(third)), orders("R3", key(third), key(E.dora19))], requests });
    for (const evaluation of cycle) {
      expect(evaluation.priority.displacedBy).toHaveLength(1);
      expect(evaluation.priority.prevailsOver).toHaveLength(1);
      expect(evaluation.priority.conflicts).toEqual([]);
      expect(evaluation.qualifications.some((q) => q.startsWith(`Displaced by ${evaluation.priority.displacedBy[0]} and prevailing over ${evaluation.priority.prevailsOver[0]} on matter incident-reporting`) && q.includes("may not compose"))).toBe(true);
    }
    const chain = evaluate(reading(), { expectations: [E.dora19, E.nis23, third], relations: [orders("R1", key(E.dora19), key(E.nis23)), orders("R2", key(E.nis23), key(third))], requests });
    expect(chain[1]?.qualifications.some((q) => q.includes("may not compose"))).toBe(true);
    expect(chain[0]?.qualifications.some((q) => q.includes("may not compose"))).toBe(false);
    expect(chain[0]?.priority.conflicts).toEqual(["EV-THIRD"]);
  });
});

describe("B8: a displaced evaluation says what knowledge says of the reading that displaces it", () => {
  it("names a contradicted displacing reading, and says nothing of a documented one", () => {
    const disputed = reading({ bearings: [{ evidence: "K-N-23", proposition: "D-19", stance: "CONTRADICTS" }] });
    const [, nis] = run(incidentPair, [orders("PREV", key(E.dora19), key(E.nis23))], disputed);
    expect(nis?.priority.displacedBy).toEqual(["EV-DORA-19"]);
    expect(nis?.qualifications.some((q) => q.includes("Displaced by EV-DORA-19") && q.includes(`The reading of ${key(E.dora19)} in D-19 that displaces this one is CONTRADICTED: knowledge evidence contradicts it.`))).toBe(true);
    const [, documented] = run(incidentPair, [orders("PREV", key(E.dora19), key(E.nis23))]);
    expect(documented?.qualifications.some((q) => q.includes("that displaces this one"))).toBe(false);
  });
});

describe("B9: a contested binding is not a candidate", () => {
  const retention: EvaluationRequest = { id: "EV-AU11", expectation: key(E.au11), subject: "w.FraudLogs", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T-LOGS-WRITTEN" };
  const binding = (id: string, value: string, proposition: string): RelationInput => ({ id, kind: "SPECIFIES", expectation: key(E.au11), parameter: "retention-period", value, proposition, source: { ref: "halden/Policy/security-logging", edition: id } });
  const contested = () => reading({ bearings: [{ evidence: "E-LOGCFG", proposition: "T-RETENTION-STANDARD", stance: "CONTRADICTS" }] });

  it("binds by the accepted binding beside a contested one, reports the contested one, and caps the requirement by the binding applied", () => {
    const evaluation = one(retention, [binding("v3", "one year", "T-RETENTION-POLICY"), binding("s2025", "six months", "T-RETENTION-STANDARD")], contested());
    expect(evaluation.parameters[0]).toMatchObject({ state: "BOUND" });
    expect(evaluation.parameters[0]?.bindings.map((b) => b.standing)).toEqual(["ASSERTED", "CONTRADICTED"]);
    expect(evaluation.requirement?.standing).toBe("ASSERTED");
    expect(evaluation.qualifications.some((q) => q.startsWith("Parameter retention-period of") && q.includes("bound to six months by s2025") && q.includes("contested, not applied"))).toBe(true);
    expect(evaluation.qualifications.some((q) => q.includes("bound 2 ways"))).toBe(false);
  });

  it("still reads two accepted bindings as a conflict, counting only the candidates", () => {
    const evaluation = one(retention, [binding("v3", "one year", "T-RETENTION-POLICY"), binding("v4", "two years", "T01"), binding("s2025", "six months", "T-RETENTION-STANDARD")], contested());
    expect(evaluation.parameters[0]?.state).toBe("CONFLICT");
    expect(evaluation.qualifications.some((q) => q.includes("bound 2 ways (v3: one year; v4: two years)"))).toBe(true);
  });
});

describe("B10: a population's coverage is capped by its completeness as its standing is", () => {
  const audit = (world: ReturnType<typeof reading>) =>
    one(
      {
        id: "EV-AUDIT-ALL",
        expectation: key(E.dora303e),
        subject: "w.Halden",
        at: MOMENT,
        conditions: DORA_CONDITIONS,
        population: { members: [{ member: "w.G2031", requirement: "T04" }], enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" },
        time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T04", evidence: "E-CL14", covers: halfYear }] },
      },
      [],
      world,
    );

  it("reads a covered listed member under a contradicted completeness as partly covered, at UNSUPPORTED, and says why", () => {
    const evaluation = audit(reading({ bearings: [{ evidence: "E-RI-REG-JAN", proposition: "T-REGISTER-COMPLETE", stance: "CONTRADICTS" }] }));
    expect(evaluation.time?.members?.[0]?.reading).toBe("COVERED");
    expect(evaluation.time).toMatchObject({ reading: "PARTLY_COVERED", standing: "UNSUPPORTED" });
    expect(evaluation.qualifications.some((q) => q.includes("the window is read over the listed members only, so the population's coverage is at most PARTLY_COVERED, at UNSUPPORTED"))).toBe(true);
  });

  it("caps the coverage's standing at an asserted completeness while the member's coverage is demonstrated", () => {
    const evaluation = audit(reading());
    expect(evaluation.time?.members?.[0]).toMatchObject({ reading: "COVERED", standing: "DEMONSTRATED" });
    expect(evaluation.time).toMatchObject({ reading: "COVERED", standing: "ASSERTED" });
  });
});
