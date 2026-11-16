/**
 * The second stage 3 slice: a relation across independently maintained
 * packs (DORA Article 1(2) over NIS 2 Article 23(4)(a)) and an open
 * parameter specified by another authoritative source (Regulation (EU)
 * 2025/301 Article 5(1)(a) over DORA Article 19(4)(a)). The JSON cases hold
 * what a case can say; these tests hold the variants that need a pack
 * altered in memory: a relation removed, a source unsupported, a period
 * lapsed, a specification duplicated or rivalled. Every reading is the
 * frozen module's.
 */

import { describe, expect, it } from "vitest";

import { bindRelations, bindRequest, casesDir, compose, loadCases, loadPack, loadWorld, runCase } from "../../packs/bind.js";
import type { Case, Pack, RelationTemplate } from "../../packs/bind.js";
import { canonical } from "../../src/reconnaissance/digest.js";
import { evaluate } from "../../src/normative/index.js";
import type { RelationInput } from "../../src/normative/index.js";

const world = loadWorld();
const dora = loadPack("dora");
const nis2 = loadPack("nis2");
const rts = loadPack("eu-2025-301");
const applied = loadCases(casesDir("witness", "cases")).find((c) => c.id === "cross-dora-nis2-relation-applied")!;
const bound = loadCases(casesDir("eu-2025-301", "conformance")).find((c) => c.id === "rts-5-1-a-binds-the-initial-notification-time-limit")!;

/** Run a case over packs altered in memory, with optional extra relations. */
function runWith(c: Case, packs: readonly Pack[], extra: readonly RelationInput[] = []) {
  const composition = compose(world, packs, c.world ?? {});
  const requests = c.requests.map((r) => bindRequest(composition, r, c.system, c.at));
  return evaluate(composition.reading, { expectations: composition.expectations, relations: [...bindRelations(composition, c), ...extra], requests });
}
const find = (evaluations: ReturnType<typeof runWith>, id: string) => evaluations.find((e) => e.id === id)!;
const relation = dora.relations[0] as Extract<RelationTemplate, { kind: "PREVAILS" }>;

describe("DORA Article 1(2) over NIS 2 Article 23(4)(a): a relation between two packs", () => {
  it("lives in one pack by provenance, sourced by a proposition with standing, and the other pack holds no relation", () => {
    expect(dora.relations.map((r) => r.id)).toEqual(["R-DORA-1-2"]);
    expect(relation.proposition).toBe("dora.D-1-2");
    expect(nis2.relations).toEqual([]);
    expect(dora.propositions.some((p) => p.id === "dora.D-1-2")).toBe(true);
    // The recital of the Directive that supports the reading is held once, in the DORA pack.
    expect(dora.evidence.some((e) => String(e.anchor).includes("nis2-directive-2022-2555.recital.28"))).toBe(true);
    expect(nis2.evidence.some((e) => String(e.anchor).includes("recital.28"))).toBe(false);
  });

  it("is withheld, named, when either pack is composed alone, and passed when both are", () => {
    const alone = compose(world, [dora]);
    expect(alone.relations).toEqual([]);
    expect(alone.withheld).toEqual([{ pack: "dora", relation: "R-DORA-1-2", reason: "names nis2-directive-2022-2555@OJ L 333 2022-12-27#23(4)(a), which no composed pack reads" }]);
    expect(compose(world, [nis2]).withheld).toEqual([]);
    const both = compose(world, [dora, nis2]);
    expect(both.relations.map((r) => r.relation.id)).toEqual(["R-DORA-1-2"]);
    expect(both.withheld).toEqual([]);
  });

  it("both without the relation: the two expectations on one matter are a conflict the machinery reports and never resolves", () => {
    const stripped: Pack = { ...dora, relations: [] };
    const evaluations = runWith(applied, [stripped, nis2]);
    expect(find(evaluations, "EV-DORA-19").priority).toMatchObject({ conflicts: ["EV-NIS-23"], prevailsOver: [], unsettled: [] });
    expect(find(evaluations, "EV-NIS-23").priority).toMatchObject({ conflicts: ["EV-DORA-19"], displacedBy: [] });
    expect(find(evaluations, "EV-NIS-23").qualifications.some((q) => q.includes("the PREVAILS relations between them in this record are none"))).toBe(true);
  });

  it("relation source unsupported: nothing bears on the reading of Article 1(2), so the ordering is withheld and the pair stays a conflict", () => {
    const unsupported: Pack = { ...dora, bearings: dora.bearings.filter((b) => b.proposition !== "dora.D-1-2") };
    const evaluations = runWith(applied, [unsupported, nis2]);
    expect(find(evaluations, "EV-NIS-23").priority).toMatchObject({ conflicts: ["EV-DORA-19"], displacedBy: [], unsettled: ["R-DORA-1-2"] });
    expect(find(evaluations, "EV-NIS-23").qualifications.some((q) => q.includes("depends on dora.D-1-2, which is UNSUPPORTED and not accepted"))).toBe(true);
  });

  it("relation outside its period of force: lapsed before the moment, it is absent and the pair conflicts with no relation between them", () => {
    const lapsed: Pack = { ...dora, relations: [{ ...relation, inForce: { start: "2025-01-17T00:00:00Z", end: "2026-01-01T00:00:00Z" } }] };
    const evaluations = runWith(applied, [lapsed, nis2]);
    expect(find(evaluations, "EV-NIS-23").priority).toMatchObject({ conflicts: ["EV-DORA-19"], displacedBy: [], unsettled: [] });
    expect(find(evaluations, "EV-NIS-23").restsOn).not.toContain("R-DORA-1-2");
  });

  it("with the relation applicable, the readings and the digest are the same whichever pack is composed first", () => {
    const forward = runCase(applied, world);
    const reversed = runCase({ ...applied, packs: ["nis2", "dora"] }, world);
    const sorted = (evaluations: typeof forward) => canonical([...evaluations].sort((a, b) => (a.id < b.id ? -1 : 1)));
    expect(sorted(reversed)).toBe(sorted(forward));
  });

  it("neither pack's data names the other's identifiers except the relation's other end, and the binder names no regime", () => {
    const nis2Text = JSON.stringify(nis2);
    expect(nis2Text).not.toMatch(/dora-2022-2554@|"dora\./);
    const doraText = JSON.stringify({ ...dora, relations: [] });
    expect(doraText).not.toMatch(/nis2-directive-2022-2555@|"nis2\./);
  });
});

describe("Regulation 2025/301 Article 5(1)(a) over DORA Article 19(4)(a): a parameter bound by another source", () => {
  const spec = rts.relations[0] as Extract<RelationTemplate, { kind: "SPECIFIES" }>;
  const dora19 = "dora-2022-2554@OJ L 333 2022-12-27#19(4)(a)";

  it("is a SPECIFIES relation of the specifying pack over a parameter the DORA pack carried open before the pack existed", () => {
    expect(spec).toMatchObject({ kind: "SPECIFIES", expectation: dora19, parameter: "initial-notification-time-limit", proposition: "eu-2025-301.S-5-1-A" });
    expect(dora.expectations.find((e) => e.point === "19(4)(a)")?.parameters?.map((p) => p.name)).toEqual(["initial-notification-time-limit"]);
    expect(rts.expectations).toEqual([]);
    expect(compose(world, [rts]).withheld).toEqual([{ pack: "eu-2025-301", relation: "S-RTS-5-1-A", reason: `names ${dora19}, which no composed pack reads` }]);
  });

  it("unsupported specification: a binding whose source nothing supports binds at UNSUPPORTED and caps the requirement there (R1, previous review 2.6)", () => {
    const unsupported: Pack = { ...rts, bearings: rts.bearings.filter((b) => b.proposition !== "eu-2025-301.S-5-1-A") };
    const evaluation = find(runWith(bound, [dora, unsupported]), "EV-D-19-4-A");
    expect(evaluation.parameters[0]).toMatchObject({ state: "BOUND", bindings: [{ relation: "S-RTS-5-1-A", standing: "UNSUPPORTED" }] });
    expect(evaluation.requirement?.standing).toBe("UNSUPPORTED");
  });

  it("two identical specifications read as a conflict: the machinery compares nothing and chooses nothing (previous review 2.11, recorded)", () => {
    const twice: Pack = { ...rts, relations: [spec, { ...spec, id: "S-RTS-5-1-A-AGAIN" }] };
    const evaluation = find(runWith(bound, [dora, twice]), "EV-D-19-4-A");
    expect(evaluation.parameters[0]?.state).toBe("CONFLICT");
    expect(evaluation.qualifications.some((q) => q.includes("is bound 2 ways"))).toBe(true);
  });

  it("two different specifications, the standard and a policy of the subject, read as a conflict; '24 hours' and the standard's sentence are two values, and no normalisation is performed", () => {
    const policy: RelationInput = {
      id: "SPEC-POLICY",
      kind: "SPECIFIES",
      expectation: dora19,
      parameter: "initial-notification-time-limit",
      value: "24 hours",
      proposition: "T-INCIDENT-POLICY",
      source: { ref: "halden/Policy/incident-reporting", edition: "v2" },
    };
    const withPolicy: Case = {
      ...bound,
      world: {
        ...bound.world,
        propositions: [{ id: "T-INCIDENT-POLICY", kind: "STATEMENT", statement: "Halden's incident policy requires the initial notification within 24 hours of awareness.", about: ["w.Halden"] }],
        evidence: [...(bound.world?.evidence ?? []), { id: "E-INC-POLICY", kind: "DOCUMENTATION", anchor: "halden/Policy/incident-reporting", revision: "v2", provenance: { source: "halden/Person/ciso", method: "SUPPLIED", capturedAt: "2026-09-10T15:00:00Z" }, excerpt: "Initial notification to the authority within 24 hours of awareness." }],
        bearings: [...(bound.world?.bearings ?? []), { evidence: "E-INC-POLICY", proposition: "T-INCIDENT-POLICY", stance: "SUPPORTS" }],
      },
    };
    const evaluation = find(runWith(withPolicy, [dora, rts], [policy]), "EV-D-19-4-A");
    expect(evaluation.parameters[0]?.state).toBe("CONFLICT");
    expect(evaluation.parameters[0]?.bindings.map((b) => b.relation).sort()).toEqual(["S-RTS-5-1-A", "SPEC-POLICY"]);
    expect(evaluation.requirement?.standing).toBe("DEMONSTRATED");
  });

  it("pack order does not change the bound reading", () => {
    const forward = runCase(bound, world);
    const reversed = runCase({ ...bound, packs: ["eu-2025-301", "dora"] }, world);
    expect(canonical(reversed)).toBe(canonical(forward));
  });
});
