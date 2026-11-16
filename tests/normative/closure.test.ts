/**
 * The stage 2 closure of docs/normative-sources-stage-2-closure-2026-09-25.md:
 * N1 to N3 of the blind repeat, C1 and C2 of the blind review, and the
 * surviving candidate mutations of the blind review's section 8 that state
 * accepted invariants (C3, C4, C5, C7, C13, C14, C16, C17). Each describe
 * names the item it closes; the mutations carry the same ids in
 * mutations/normative.json.
 */

import { describe, expect, it } from "vitest";

import type { EvaluationRequest, NormativeInput, RelationInput } from "../../src/normative/index.js";
import { evaluate } from "../../src/normative/index.js";
import { canonical } from "../../src/reconnaissance/digest.js";
import { DORA_CONDITIONS, EXPECTATIONS, MOMENT, accept, key, reading } from "./world.js";

const E = EXPECTATIONS;
const ALL: NormativeInput["expectations"] = Object.values(E);
const third = { ...E.dora303e, matter: "incident-reporting" };
const INCIDENT: NormativeInput["expectations"] = [E.dora19, E.nis23, third];

function run(requests: readonly EvaluationRequest[], relations: readonly RelationInput[] = [], world = reading(), expectations = ALL) {
  return evaluate(world, { expectations, relations, requests });
}
function one(request: EvaluationRequest, relations: readonly RelationInput[] = [], world = reading(), expectations = ALL) {
  const [evaluation] = run([request], relations, world, expectations);
  if (evaluation === undefined) throw new Error("no evaluation");
  return evaluation;
}
const find = (evaluations: ReturnType<typeof run>, id: string) => {
  const evaluation = evaluations.find((e) => e.id === id);
  if (evaluation === undefined) throw new Error(`no ${id}`);
  return evaluation;
};

const HALF_YEAR = { period: { start: "2026-01-01T00:00:00Z", end: "2026-07-01T00:00:00Z" }, rule: "stated-by-source", computedBy: "reviewer/Person/reviewer" };
const halfYear = HALF_YEAR.period;
const q1 = { start: "2026-01-01T00:00:00Z", end: "2026-04-01T00:00:00Z" };
const q2 = { start: "2026-04-01T00:00:00Z", end: "2026-07-01T00:00:00Z" };

const reporting = (id: string, expectation: string, over: Partial<EvaluationRequest> = {}): EvaluationRequest => ({ id, expectation, subject: "w.Halden", at: MOMENT, conditions: [{ proposition: "T01" }], requirement: "T01", ...over });
const orders = (id: string, prevails: string, over: string, extra: Partial<Extract<RelationInput, { kind: "PREVAILS" }>> = {}): RelationInput => ({ id, kind: "PREVAILS", prevails, over, proposition: "D-SECTOR-ACT", source: { ref: "dora-2022-2554", edition: "OJ L 333 2022-12-27" }, ...extra });
const agreement = (over: Partial<EvaluationRequest>): EvaluationRequest => ({ id: "EV-G2031", expectation: key(E.dora303f), subject: "w.G2031", at: MOMENT, conditions: DORA_CONDITIONS, requirement: "T04", ...over });
const audit = (members: NonNullable<EvaluationRequest["population"]>["members"]): EvaluationRequest => ({ id: "EV-AUDIT-ALL", expectation: key(E.dora303e), subject: "w.Halden", at: MOMENT, conditions: DORA_CONDITIONS, population: { members, enumeratedBy: "E-RI-REG", completeness: "T-REGISTER-COMPLETE" } });

describe("N1: every accepted displacer is listed, none ranked, whatever the order of the call", () => {
  const requests = [reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23)), reporting("EV-THIRD", key(third))];
  const relations = [orders("R-NIS", key(E.nis23), key(E.dora19)), orders("R-THIRD", key(third), key(E.dora19))];

  it("lists both displacers in id order in the field and the summary, with one digest and one canonical output in either order", () => {
    const forward = find(run(requests, relations, reading(), INCIDENT), "EV-DORA-19");
    const reversed = find(run([...requests].reverse(), relations, reading(), INCIDENT), "EV-DORA-19");
    expect(forward.priority.displacedBy).toEqual(["EV-NIS-23", "EV-THIRD"]);
    expect(forward.explanation.summary).toContain("displaced by EV-NIS-23, EV-THIRD");
    expect(reversed.priority.displacedBy).toEqual(["EV-NIS-23", "EV-THIRD"]);
    expect(reversed.inputsDigest).toBe(forward.inputsDigest);
    expect(canonical(reversed)).toBe(canonical(forward));
  });

  it("digests one displacer and two apart, and reads an undisplaced evaluation as displaced by none", () => {
    const one = find(run(requests, [relations[0]!], reading(), INCIDENT), "EV-DORA-19");
    const two = find(run(requests, relations, reading(), INCIDENT), "EV-DORA-19");
    expect(one.priority.displacedBy).toEqual(["EV-NIS-23"]);
    expect(one.inputsDigest).not.toBe(two.inputsDigest);
    expect(find(run(requests, relations, reading(), INCIDENT), "EV-NIS-23").priority.displacedBy).toEqual([]);
  });
});

describe("N2 (B5 decided): standing and coverage are two readings of one term, and the evaluation says so", () => {
  it("reads ALTERNATIVE(contradicted, demonstrated and covered) as CONTRADICTED for standing and COVERED for time, naming the route and that COVERED does not mean the requirement holds", () => {
    const evaluation = one(agreement({ requirement: { alternative: ["T05", "T04"] }, time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T04", evidence: "E-CL14", covers: halfYear }] } }));
    expect(evaluation.requirement?.standing).toBe("CONTRADICTED");
    expect(evaluation.time).toMatchObject({ reading: "COVERED", standing: "DEMONSTRATED" });
    expect(evaluation.explanation.summary).toContain("requirement CONTRADICTED; window COVERED at DEMONSTRATED");
    expect(evaluation.qualifications).toContain(
      "Two readings, not one: the requirement is CONTRADICTED and the window is COVERED at DEMONSTRATED. Standing says what the record licenses about the term, and a contradiction is never weighed away. Coverage says whether a route the term allows has observations over the window, read over its leaves the record does not contradict: here T04. COVERED does not mean the requirement holds; nothing here says that.",
    );
  });

  it("says nothing of two readings where the requirement is not contradicted, or where nothing covers the window", () => {
    const clean = one(agreement({ time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T04", evidence: "E-CL14", covers: halfYear }] } }));
    expect(clean.qualifications.some((q) => q.startsWith("Two readings"))).toBe(false);
    const uncovered = one(agreement({ requirement: { alternative: ["T05", "T04"] }, time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [] } }));
    expect(uncovered.time?.reading).toBe("NOT_COVERED");
    expect(uncovered.qualifications.some((q) => q.startsWith("Two readings"))).toBe(false);
  });
});

describe("N3: a member's leaf is about that member and about no other member of the population", () => {
  it("accepts one member-specific proposition", () => {
    expect(one(audit([{ member: "w.G2031", requirement: "T04" }])).population?.counts.DEMONSTRATED).toBe(1);
  });

  it("refuses one proposition about all the members read for each of them", () => {
    expect(() => run([audit([{ member: "w.G2031", requirement: "T-OTHER-ACT" }, { member: "w.MeridianIT", requirement: "T-OTHER-ACT" }])])).toThrow(/is about w.MeridianIT, w.G2031, which includes w.MeridianIT, another member of the same population/);
  });

  it("accepts several distinct propositions each about its own member, a statement about the subject and a member included", () => {
    const evaluation = one(audit([{ member: "w.G2031", requirement: "T04" }, { member: "w.CustomerApp", requirement: "T15" }, { member: "w.Register", requirement: "T17" }]));
    expect(evaluation.population?.counts.DEMONSTRATED).toBe(3);
  });

  it("refuses mixed member mappings where one leaf is about another member, even inside a nested term", () => {
    expect(() => run([audit([{ member: "w.G2031", requirement: "T04" }, { member: "w.MeridianIT", requirement: { joint: ["T-OTHER-ACT", "T-OTHER-ACT"] } }])])).toThrow(/another member of the same population/);
  });
});

describe("C1: equivalent requests have one digest whatever order their lists were given in", () => {
  const base = agreement({ requirement: { joint: ["T04", "T05"] } });
  it("gives one digest across condition order, joint part order, observation order, member order and acceptance order", () => {
    const conditions = one({ ...base, conditions: [...DORA_CONDITIONS].reverse() });
    expect(conditions.inputsDigest).toBe(one(base).inputsDigest);
    expect(one(agreement({ requirement: { joint: ["T05", "T04"] } })).inputsDigest).toBe(one(base).inputsDigest);
    const timed = (observations: NonNullable<EvaluationRequest["time"]>["observations"]) => one(agreement({ time: { mode: "THROUGHOUT", window: HALF_YEAR, observations } }));
    expect(timed([{ proposition: "T04", evidence: "E-CL14", covers: q1 }, { proposition: "T04", evidence: "E-CL14", covers: q2 }]).inputsDigest).toBe(timed([{ proposition: "T04", evidence: "E-CL14", covers: q2 }, { proposition: "T04", evidence: "E-CL14", covers: q1 }]).inputsDigest);
    expect(one(audit([{ member: "w.G2031", requirement: "T04" }, { member: "w.CustomerApp", requirement: "T15" }])).inputsDigest).toBe(one(audit([{ member: "w.CustomerApp", requirement: "T15" }, { member: "w.G2031", requirement: "T04" }])).inputsDigest);
    const a = accept("T26", "counsel/Person/a");
    const b = accept("T26", "counsel/Person/b");
    expect(one(base, [], reading({ acceptances: [a, b] })).inputsDigest).toBe(one(base, [], reading({ acceptances: [b, a] })).inputsDigest);
  });
});

describe("C2: the reading and its order do not follow the order of the call, and every acceptance that settles nothing is reported", () => {
  it("gives one canonical output for three rivals in conflict whatever the order of the requests", () => {
    const requests = [reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23)), reporting("EV-THIRD", key(third))];
    const forward = find(run(requests, [], reading(), INCIDENT), "EV-DORA-19");
    const rotated = find(run([requests[2]!, requests[0]!, requests[1]!], [], reading(), INCIDENT), "EV-DORA-19");
    expect(forward.priority.conflicts).toEqual(["EV-NIS-23", "EV-THIRD"]);
    expect(canonical(rotated)).toBe(canonical(forward));
  });

  it("says that a condition declares no settler where one is accepted anyway", () => {
    const evaluation = one(reporting("EV-DORA-19", key(E.dora19)), [], reading({ acceptances: [accept("T01", "halden/Person/compliance-officer")] }));
    expect(evaluation.qualifications).toContain("T01 was accepted by halden/Person/compliance-officer; the condition declares no settler, so the record shows it and that acceptance settles nothing here.");
  });

  it("reports an acceptance of a relation condition by a source its settlers do not name, and lets it settle nothing (C16)", () => {
    const relation = orders("PREV", key(E.dora19), key(E.nis23), { conditions: [{ proposition: "T-IDENTIFIED", settlers: ["authority/Person/*"] }] });
    const [dora, nis] = run([reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23))], [relation], reading({ acceptances: [accept("T-IDENTIFIED", "halden/Person/compliance-officer")] }));
    expect(nis?.priority.displacedBy).toEqual([]);
    expect(dora?.priority.unsettled).toEqual(["PREV"]);
    expect(dora?.qualifications.some((q) => q.includes("T-IDENTIFIED (accepted by halden/Person/compliance-officer, not among its declared settlers authority/Person/*, which settles nothing), not met"))).toBe(true);
  });
});

describe("candidate mutations of the blind review, section 8, that state accepted invariants", () => {
  it("C3: a wildcard settler is a prefix on system/type/, so a near miss on the type settles nothing", () => {
    const evaluation = one(reporting("EV-DORA-19", key(E.dora19), { conditions: [{ proposition: "T26", settlers: ["counsel/Person/*"] }] }), [], reading({ acceptances: [accept("T26", "counsel/Personnel/z")] }));
    expect(evaluation.applicability.conditions[0]).toMatchObject({ state: "UNSETTLED", undeclaredAcceptances: ["counsel/Personnel/z"] });
    expect(evaluation.applicability.reading).toBe("APPLIES_UNSETTLED");
  });

  it("C4: a declaration nothing reaches is not support, so a contradicted condition beside one reads refuted, not contested", () => {
    const world = reading({
      evidence: [{ id: "E-DEAD", kind: "IMPLEMENTATION", anchor: "halden/Handler/product-export", provenance: { source: "reviewer/Person/reviewer", method: "OBSERVED", capturedAt: MOMENT }, reached: { callers: [], enumeration: { set: "every handler registration under src/", by: "REFERENCES" } } }],
      bearings: [{ evidence: "E-DEAD", proposition: "T-MANUFACTURES", stance: "SUPPORTS" }],
    });
    const evaluation = one(reporting("EV-CRA", key(E.dora19), { conditions: [{ proposition: "T-MANUFACTURES" }] }), [], world);
    expect(evaluation.applicability.conditions[0]?.state).toBe("REFUTED");
    expect(evaluation.applicability.reading).toBe("DOES_NOT_APPLY");
  });

  it("C5: adjacent observations of one leaf compose into one covered period", () => {
    const evaluation = one(agreement({ time: { mode: "THROUGHOUT", window: HALF_YEAR, observations: [{ proposition: "T04", evidence: "E-CL14", covers: q1 }, { proposition: "T04", evidence: "E-CL14", covers: q2 }] } }));
    expect(evaluation.time?.covered).toEqual([{ start: "2026-01-01T00:00:00.000Z", end: "2026-07-01T00:00:00.000Z" }]);
    expect(evaluation.time?.reading).toBe("COVERED");
  });

  it("C7: an expectation is not in force at the instant its period of force ends, and is just before it", () => {
    const bounded = { ...E.dora19, inForce: { start: "2026-01-01T00:00:00Z", end: MOMENT } };
    expect(one(reporting("EV-DORA-19", key(E.dora19)), [], reading(), [bounded]).applicability.reading).toBe("NOT_IN_FORCE");
    expect(one(reporting("EV-DORA-19", key(E.dora19), { at: "2026-09-24T11:59:59.999Z" }), [], reading(), [bounded]).applicability.reading).toBe("APPLIES");
  });

  it("C13: two readings as at different moments have different digests, the readings alike", () => {
    const now = one(reporting("EV-DORA-19", key(E.dora19)));
    const later = one(reporting("EV-DORA-19", key(E.dora19), { at: "2026-09-25T12:00:00Z" }));
    expect(later.applicability.reading).toBe(now.applicability.reading);
    expect(later.inputsDigest).not.toBe(now.inputsDigest);
  });

  it("C14: the expectation record is digested, so a period of force that contains the moment, or another matter, changes the digest", () => {
    const plain = one(reporting("EV-DORA-19", key(E.dora19)));
    const bounded = one(reporting("EV-DORA-19", key(E.dora19)), [], reading(), [{ ...E.dora19, inForce: { start: "2026-01-01T00:00:00Z" } }]);
    expect(bounded.applicability.reading).toBe(plain.applicability.reading);
    expect(bounded.inputsDigest).not.toBe(plain.inputsDigest);
    expect(one(reporting("EV-DORA-19", key(E.dora19)), [], reading(), [{ ...E.dora19, matter: "incident-notification" }]).inputsDigest).not.toBe(plain.inputsDigest);
  });

  it("C17: the displacement sentence names the standing the source proposition has", () => {
    const [, nis] = run([reporting("EV-DORA-19", key(E.dora19)), reporting("EV-NIS-23", key(E.nis23))], [orders("PREV", key(E.dora19), key(E.nis23))]);
    expect(nis?.qualifications.some((q) => q.includes("under PREV, sourced by D-SECTOR-ACT (ASSERTED), whose conditions are met."))).toBe(true);
  });
});
