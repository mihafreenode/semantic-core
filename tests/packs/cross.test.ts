/**
 * DORA and GDPR share one reality. The ten cross-pack properties stage 3's
 * first checkpoint asks for, each over the one Halden world and the two
 * packs, composed in every way that matters.
 */

import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { PACKS_ROOT, bindRelations, bindRequest, casesDir, compose, loadCases, loadPack, loadWorld, runCase } from "../../packs/bind.js";
import type { Case } from "../../packs/bind.js";
import { canonical } from "../../src/reconnaissance/digest.js";
import { standing } from "../../src/reconnaissance/model.js";
import { evaluate } from "../../src/normative/index.js";

const world = loadWorld();
const dora = loadPack("dora");
const gdpr = loadPack("gdpr");
const packs = new Map([["dora", dora] as const, ["gdpr", gdpr] as const]);
const cross = loadCases(casesDir("witness", "cases"));
const agreement = cross.find((c) => c.id === "cross-one-agreement-two-regimes")!;
const occurrence = cross.find((c) => c.id === "cross-one-occurrence-two-classifications")!;

/** The standing of every world proposition under a composition. */
function worldStandings(composition: ReturnType<typeof compose>): Record<string, string> {
  return Object.fromEntries(world.propositions.map((p) => [p.id, standing(composition.reading.model, p.id).summary]));
}

describe("one canonical reality read by two packs", () => {
  it("1. the same canonical proposition is read by both packs: T04 is a leaf of DORA 30(3)(e)(i) and of GDPR 28(3)(h)", () => {
    const evaluations = runCase(agreement, world, packs);
    const doraAudit = evaluations.find((e) => e.id === "EV-DORA-AUDIT")!;
    const gdprAudit = evaluations.find((e) => e.id === "EV-GDPR-AUDIT")!;
    expect(doraAudit.requirement?.leaves.map((l) => l.proposition)).toContain("T04");
    expect(gdprAudit.requirement?.leaves.map((l) => l.proposition)).toContain("T04");
    expect(doraAudit.expectation.startsWith("dora-2022-2554@")).toBe(true);
    expect(gdprAudit.expectation.startsWith("gdpr-2016-679@")).toBe(true);
  });

  it("2. and 3. adding either pack alters no canonical fact: every world proposition has one standing under the world alone, with DORA, with GDPR and with both", () => {
    const alone = worldStandings(compose(world, []));
    expect(worldStandings(compose(world, [dora]))).toEqual(alone);
    expect(worldStandings(compose(world, [gdpr]))).toEqual(alone);
    expect(worldStandings(compose(world, [dora, gdpr]))).toEqual(alone);
  });

  it("4. one evidence record bears on the proposition both regimes read, and is held once in the composed model", () => {
    const composition = compose(world, [dora, gdpr]);
    const bearings = composition.reading.model.bearings.filter((b) => b.evidence === "E-G2031-CL14" && b.proposition === "T04");
    expect(bearings).toHaveLength(1);
    expect([...composition.reading.model.evidence.keys()].filter((id) => id === "E-G2031-CL14")).toHaveLength(1);
    const evaluations = runCase(agreement, world, packs);
    for (const id of ["EV-DORA-AUDIT", "EV-GDPR-AUDIT"]) {
      const evaluation = evaluations.find((e) => e.id === id)!;
      expect(standing(composition.reading.model, "T04").supports.demonstrates).toContain("E-G2031-CL14");
      expect(evaluation.restsOn).toContain("T04");
    }
  });

  it("5. two regimes classify one occurrence differently: two propositions about w.Occ0814, each read as a condition by one pack with its own settler", () => {
    const evaluations = runCase(occurrence, world, packs);
    const d = evaluations.find((e) => e.id === "EV-DORA-19")!;
    const g = evaluations.find((e) => e.id === "EV-GDPR-33")!;
    const major = d.applicability.conditions.find((c) => c.proposition === "T28")!;
    const breach = g.applicability.conditions.find((c) => c.proposition === "T-OCC-BREACH")!;
    expect(major.settlers).toEqual(["halden/Person/incident-manager"]);
    expect(breach.settlers).toEqual(["halden/Person/dpo"]);
    expect(major.standing).toBe("ASSERTED");
    expect(breach.standing).toBe("CLAIMED");
    for (const p of ["T28", "T-OCC-BREACH"]) expect(world.propositions.find((x) => x.id === p && x.kind === "STATEMENT" && x.about.includes("w.Occ0814"))).toBeDefined();
  });

  it("6. different expectations read one agreement differently: DORA 30(3)(f) contradicted, GDPR 28(3)(h) demonstrated, DORA 30(3)(e)(i) demonstrated, GDPR 28(3)(d) contradicted", () => {
    const evaluations = runCase(agreement, world, packs);
    const byId = Object.fromEntries(evaluations.map((e) => [e.id, e.requirement?.standing]));
    expect(byId).toEqual({ "EV-DORA-AUDIT": "DEMONSTRATED", "EV-DORA-EXIT": "CONTRADICTED", "EV-GDPR-AUDIT": "DEMONSTRATED", "EV-GDPR-SUBPROC": "CONTRADICTED" });
    for (const e of evaluations) expect(e.priority.conflicts).toEqual([]);
  });

  it("7. removing one pack leaves the canonical world unchanged: the world file and the world's part of the model are byte-identical with and without each pack", () => {
    const file = path.join(PACKS_ROOT, "witness", "halden.json");
    const before = createHash("sha256").update(readFileSync(file)).digest("hex");
    const both = compose(world, [dora, gdpr]);
    const doraOnly = compose(world, [dora]);
    const gdprOnly = compose(world, [gdpr]);
    const worldPart = (c: typeof both) =>
      canonical({
        propositions: world.propositions.map((p) => c.reading.model.propositions.get(p.id)),
        evidence: world.evidence.map((e) => c.reading.model.evidence.get(e.id)),
        bearings: c.reading.model.bearings.filter((b) => world.evidence.some((e) => e.id === b.evidence)),
      });
    expect(worldPart(doraOnly)).toBe(worldPart(both));
    expect(worldPart(gdprOnly)).toBe(worldPart(both));
    expect(createHash("sha256").update(readFileSync(file)).digest("hex")).toBe(before);
  });

  it("8. pack evaluation writes into nothing: the composed model is unchanged by evaluating every cross case", () => {
    const composition = compose(world, [dora, gdpr], agreement.world ?? {});
    const before = canonical(composition.reading.model);
    const requests = agreement.requests.map((r) => bindRequest(composition, r, agreement.system, agreement.at));
    evaluate(composition.reading, { expectations: composition.expectations, relations: bindRelations(composition, agreement), requests });
    expect(canonical(composition.reading.model)).toBe(before);
  });

  it("9. pack order does not affect canonical output: the same evaluations, byte for byte, whichever pack is composed first", () => {
    const forward = runCase({ ...agreement, packs: ["dora", "gdpr"] } as Case, world, packs);
    const reversed = runCase({ ...agreement, packs: ["gdpr", "dora"] } as Case, world, packs);
    const sorted = (evaluations: typeof forward) => canonical([...evaluations].sort((a, b) => (a.id < b.id ? -1 : 1)));
    expect(sorted(reversed)).toBe(sorted(forward));
    expect(new Set(forward.map((e) => e.inputsDigest))).toEqual(new Set(reversed.map((e) => e.inputsDigest)));
  });

  it("10. pack-specific identifiers never leak into canonical organisational identity, and a pack holds no fact about the world", () => {
    const prefixes = [dora, gdpr].map((p) => `${p.id}.`);
    const worldIds = [...world.concepts.map((c) => c.id), ...world.propositions.map((p) => p.id), ...world.evidence.map((e) => e.id)];
    for (const id of worldIds) for (const prefix of prefixes) expect(id.startsWith(prefix), `${id} carries a pack prefix`).toBe(false);
    for (const p of world.propositions) {
      const about = p.kind === "STATEMENT" ? p.about : [p.from, p.to];
      for (const concept of about) expect(world.concepts.some((c) => c.id === concept), `${p.id} is about ${concept}`).toBe(true);
    }
    for (const pack of [dora, gdpr]) {
      const text = readFileSync(path.join(PACKS_ROOT, pack.id, "pack.json"), "utf8");
      for (const concept of world.concepts) expect(text.includes(`"${concept.id}"`), `pack ${pack.id} names ${concept.id}`).toBe(false);
      for (const proposition of world.propositions) expect(text.includes(`"${proposition.id}"`), `pack ${pack.id} names ${proposition.id}`).toBe(false);
      for (const concept of pack.concepts) expect(concept.kind).toBe("RULE");
    }
  });
});
